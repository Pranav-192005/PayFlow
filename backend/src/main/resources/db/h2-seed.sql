INSERT INTO public."user" (id, first_name, last_name, username, email, "password")
VALUES (1, 'Pranav', 'PayFlow', 'pranav', 'pranav@payflow.in', '$2a$10$MMOkMuO8zVcXl8YH2GrZSOYf/9zeC/sznGHRVzAq0T8.tzet7QJWq');
INSERT INTO public."user" (id, first_name, last_name, username, email, "password")
VALUES (2, 'Linda', 'Calvin', 'lindacalvin', 'linda@calvin.com', '$2a$10$I5hOscIFqw73AU2/my0H0.vHAjI/rxXGcI49PB/jl8krTcM7VqkCy');
INSERT INTO public."user" (id, first_name, last_name, username, email, "password")
VALUES (3, 'Jeffrey', 'Taylor', 'jeffreytaylor', 'jeffrey@taylor.com', '$2a$10$0grDMvQ7mSRLDAS6zuGOp.0ycwhgAzyE2FgLHzCV8KaXXP2TtGJ/W');
ALTER SEQUENCE public.user_seq RESTART WITH 4;

INSERT INTO public.role (id, "type") VALUES (1, 'ROLE_USER');
INSERT INTO public.role (id, "type") VALUES (2, 'ROLE_ADMIN');
ALTER SEQUENCE role_seq RESTART WITH 3;

INSERT INTO public.user_role (user_id, role_id) VALUES (1, 1);
INSERT INTO public.user_role (user_id, role_id) VALUES (1, 2);
INSERT INTO public.user_role (user_id, role_id) VALUES (2, 1);
INSERT INTO public.user_role (user_id, role_id) VALUES (2, 2);
INSERT INTO public.user_role (user_id, role_id) VALUES (3, 1);

INSERT INTO public."type" (id, "name", description) VALUES (1, 'Transfer', 'Transfer type');
INSERT INTO public."type" (id, "name", description) VALUES (2, 'Payment', 'Payment type');
INSERT INTO public."type" (id, "name", description) VALUES (3, 'Shopping', 'Shopping type');
ALTER SEQUENCE type_seq RESTART WITH 4;
