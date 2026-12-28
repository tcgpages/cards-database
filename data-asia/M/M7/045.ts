import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ナゲキ" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "５匹の 群れで 稽古に はげむ。 稽古に ついていけない ものは 帯を 捨てて 群れを 去る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ともえなげ" },
			damage: 20,
			cost: ["Fighting"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "ガッツファイト" },
			damage: 110,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735210 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [538],
}

export default card
