import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ユキカブリ" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "春になると アイスキャンディーの ような 触感の 木の実が お腹の まわりに 生る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こなゆき" },
			cost: ["Water"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ダブルスマッシュ" },
			damage: "30×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563404,
				tcgplayer: 604116,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563404 },
		},
	],
	rarity: "Common",
	dexId: [459],
}

export default card
