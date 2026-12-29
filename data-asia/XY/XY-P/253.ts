import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ビーストファング" },
			damage: "10+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手の場の「ポケモンEX」の数×50ダメージを追加。" },
		},
		{
			name: { ja: "ドラゴンストライク" },
			damage: 130,
			cost: ["Fire", "Water", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「ドラゴンストライク」が使えない。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602157,
				cardmarket: 553978,
			},
		},
	],
	rarity: "Promo",
	dexId: [373],
}

export default card
