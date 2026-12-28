import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "グライオン四" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",
	level: 53,

	attacks: [
		{
			name: { ja: "はさむ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "しこみバリ" },
			damage: "10+",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。ウラなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608782 },
		},
	],
	rarity: "None",
	dexId: [472],
	suffix: "SP",
}

export default card
