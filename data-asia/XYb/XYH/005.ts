import { Card } from "../../../interfaces"
import Set from "../XYH"

const card: Card = {
	set: Set,
	name: { ja: "ブルー" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "小さな ポケモンが 逃げ出すほどの 怖い顔が 逆に かわいいと 女性に 人気の ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あばれてこわす" },
			damage: 50,
			cost: ["Fairy", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562868,
				tcgplayer: 605424,
			},
		},
	],
	rarity: "None",
	dexId: [209],
}

export default card
