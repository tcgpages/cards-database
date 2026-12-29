import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "メガチルタリスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Fairy"],
	stage: "MEGA",
	evolveFrom: { ja: "チルタリスEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ミストパージ" },
			damage: "100+",
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "このポケモンに特殊エネルギーがついているなら、30ダメージを追加し、自分のポケモン全員のHPを、それぞれ「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563026,
				tcgplayer: 602968,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563026 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [334],
}

export default card
