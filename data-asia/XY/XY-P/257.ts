import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガボーマンダEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Dragon"],
	stage: "MEGA",
	evolveFrom: { ja: "ボーマンダEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "サべージウイング" },
			damage: "100+",
			cost: ["Fire", "Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている基本炎エネルギーを好きなだけトラッシュし、トラッシュした基本炎エネルギーの数×40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602161,
				cardmarket: 553998,
			},
		},
	],
	rarity: "Promo",
	dexId: [373],
}

export default card
