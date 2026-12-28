import { Card } from "../../../interfaces"
import Set from "../DPt4-Sgf"

const card: Card = {
	set: Set,
	name: { ja: "キャモメ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "じょうしょう きりゅうに のって グライダーのように おおぞらを まい くちばしに はさんだ エサをはこぶ。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675990 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675990,
				tcgplayer: 609394,
			},
		},
	],
	rarity: "None",
	dexId: [278],
}

export default card
