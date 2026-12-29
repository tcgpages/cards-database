import { Card } from "../../../interfaces"
import Set from "../DPt-GBna"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "かみなりぐもの なかに いると いわれる でんせつの ポケモン。 カミナリを じざいに あやつる。" },
	stage: "Basic",
	level: 40,

	attacks: [
		{
			name: { ja: "ドリルくちばし" },
			damage: 30,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
		{
			name: { ja: "いかずちのつばさ" },
			damage: "50+",
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678450,
				tcgplayer: 609002,
			},
		},
	],
	rarity: "None",
	dexId: [145],
}

export default card
