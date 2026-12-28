import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ハンテール" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "深海に 生息する ポケモン。 小魚の 形をした 尻尾で 獲物を 誘き寄せ 捕まえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "パールル" },

	attacks: [
		{
			name: { ja: "パワフルストーム" },
			damage: "20×",
			cost: ["Water"],
			effect: { ja: "自分の場のポケモンについているエネルギーの合計×20ダメージ。" },
		},
		{
			name: { ja: "かみくだく" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563782,
				tcgplayer: 603757,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563782,
				tcgplayer: 603757,
			},
		},
	],
	rarity: "Rare",
	dexId: [367],
}

export default card
