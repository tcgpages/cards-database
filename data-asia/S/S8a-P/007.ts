import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "＿のピカチュウ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",
	level: "17",

	attacks: [
		{
			name: { ja: "おたんじょうび" },
			damage: "30+",
			cost: ["Lightning", "Lightning"],
			effect: { ja: "今日がこのカードの持ち主の誕生日ならコインを投げ、「おもて」なら、50ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594628 },
		},
	],
	rarity: "Classic Collection",
	dexId: [25],
}

export default card
