import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "メガサーナイトEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Fairy"],
	stage: "MEGA",
	evolveFrom: { ja: "サーナイトEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ブリリアントアロー" },
			damage: "30×",
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "自分の場のポケモンについている妖エネルギーの合計×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563805 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563805 },
		},
	],
	rarity: "Double rare",
	dexId: [282],
}

export default card
