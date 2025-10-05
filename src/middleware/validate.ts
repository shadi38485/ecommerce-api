import { z } from "zod";
import { Request, Response, NextFunction } from "express";

type Schemas = {
  body?: z.ZodTypeAny;
  params?: z.ZodTypeAny;
  query?: z.ZodTypeAny;
};

export function validate(schemas: Schemas) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (schemas.body) {
      const r = schemas.body.safeParse(req.body);
      if (!r.success)
        return res
          .status(400)
          .json({ error: "VALIDATION_ERROR", issues: r.error.issues });
      req.body = r.data;
    }
    if (schemas.params) {
      const r = schemas.params.safeParse(req.params);
      if (!r.success)
        return res
          .status(400)
          .json({ error: "VALIDATION_ERROR", issues: r.error.issues });
      req.params = r.data as any;
    }
    if (schemas.query) {
      const r = schemas.query.safeParse(req.query);
      if (!r.success)
        return res
          .status(400)
          .json({ error: "VALIDATION_ERROR", issues: r.error.issues });
      req.query = r.data as any;
    }
    next();
  };
}
