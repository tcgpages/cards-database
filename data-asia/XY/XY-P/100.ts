import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "レックウザ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Dragon"],

	description: { ja: "雲より はるか上の オゾン層に 生息しているため 地上から 姿を 見ることは できない。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "オゾンウォール" },
			effect: { ja: "このポケモンは、ベンチにいるかぎり、ワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "りゅうのはどう" },
			damage: 130,
			cost: ["Fire", "Fire", "Lightning", "Colorless"],
			effect: { ja: "自分の山札を上から3枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602005,
				cardmarket: 553219,
			},
		},
	],
	rarity: "Promo",
	dexId: [384],
}

export default card
