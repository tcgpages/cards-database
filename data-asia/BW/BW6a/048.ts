import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ミミロル" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "丸めている 耳を 勢いよく 伸ばして 地面を たたくと 自分でも 驚くほど 跳ねるぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "けとばす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568734,
				tcgplayer: 601548,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568734,
				tcgplayer: 601548,
			},
		},
	],
	rarity: "Common",
	dexId: [427],
}

export default card
