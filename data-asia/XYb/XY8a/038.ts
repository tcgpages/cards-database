import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ブルー" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "小さな ポケモンが 逃げ出すほどの 怖い顔が 逆に かわいいと 女性に 人気の ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほえる" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "かみつく" },
			damage: 40,
			cost: ["Fairy", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563356 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563356 },
		},
	],
	rarity: "Common",
	dexId: [209],
}

export default card
