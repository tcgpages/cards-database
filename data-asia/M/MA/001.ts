import { Card } from "../../../interfaces"
import Set from "../MA"

const card: Card = {
	set: Set,
	name: { ja: "シェイミ" },
	illustrator: "tono",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "グラシデアの花が 咲く 季節  感謝の 心を 届けるために  飛び立つと 言われている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "はなのカーテン" },
			effect: { ja: "このポケモンがいるかぎり、自分のベンチポケモン（「ルールを持つポケモン」をのぞく）全員は、相手のワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 737238 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [492],
}

export default card
