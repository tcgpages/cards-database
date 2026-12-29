import { Card } from "../../../interfaces"
import Set from "../MEZ"

const card: Card = {
	set: Set,
	name: { ja: "ゾロア" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "人や ほかの ポケモンに 化ける。 自分の 正体を 隠すことで 危険から 身を 守っているのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふむ" },
			damage: 10,
			cost: ["Darkness"],
		},
		{
			name: { ja: "ひっかく" },
			damage: 30,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709133 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [570],
}

export default card
