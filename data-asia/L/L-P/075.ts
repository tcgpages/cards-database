import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "レックウザ" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "はるか じょうくうの オゾンそうの なかを とんでいるため さいきんまで すがたを みた ものは いなかった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れっかのやり" },
			damage: 100,
			cost: ["Fire", "Fire", "Lightning", "Lightning"],
			effect: { ja: "このポケモンについている炎エネルギーと雷エネルギーを、それぞれ1個ずつトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608614,
				cardmarket: 566215,
			},
		},
	],
	rarity: "Promo",
	dexId: [384],
}

export default card
