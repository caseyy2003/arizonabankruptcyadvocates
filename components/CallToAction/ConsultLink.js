import Link from "next/link";
import Icon from "@/components/Icon";
import { site } from "@/config/site";

export default function ConsultLink() {
  return (
    <Link className="button" href={site.consultation}>
      Request a Free Consultation <Icon name="arrow" />
    </Link>
  );
}
