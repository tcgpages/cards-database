import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "カルボウ" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "焼けた 木炭に 命が 宿り ポケモンになった。 燃える 闘志で 強敵にも 戦いを 挑む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ヒートブラスト" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744975,
				tcgplayer: 589026,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [935],
}

export default card
