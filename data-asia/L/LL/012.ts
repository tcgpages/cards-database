import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "パチリス" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "じこはつでん" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分の手札の雷エネルギーを2枚まで、このポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "ビリビリボルト" },
			damage: 50,
			cost: ["Lightning", "Lightning"],
			effect: { ja: "このポケモンについているエネルギーをすべて、ロストゾーンにおく。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 668946,
				tcgplayer: 608631,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [417],
}

export default card
