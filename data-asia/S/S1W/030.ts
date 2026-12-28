import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ヤジロン" },
	illustrator: "Uta",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "一本足で 回転しながら 移動する。 逆さまに なって 回転する ヤジロンも 見かける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビーム" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "すなしぶき" },
			damage: 30,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568543 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [343],
}

export default card
