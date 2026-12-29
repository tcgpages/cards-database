import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ウパー" },
	illustrator: "Katsunori Sato",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "地上を 歩きまわるときは ぬるぬるした 毒の 粘膜で 体の表面を 覆っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735182 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [194],
}

export default card
