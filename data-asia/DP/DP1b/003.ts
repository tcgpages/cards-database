import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "カラサリス" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "からだから のびる いとを えだに まきつけて おちないように こてい。 じっと うごかずに しんかを まつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "マユルド" },
	level: 8,

	attacks: [
		{
			name: { ja: "かたくなる" },
			cost: ["Grass"],
			effect: { ja: "次の相手の番、自分の受けるワザによるダメージが「30」以下なら、自分はそのダメージを受けない。" },
		},
		{
			name: { ja: "からむいと" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このワザを受けた相手はワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [266],
}

export default card
