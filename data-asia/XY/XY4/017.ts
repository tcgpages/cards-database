import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "オーダイル" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],

	description: { ja: "普段は ゆっくりとした 動きだが 獲物に かみつくときは 目にも 止まらない スピードだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "アリゲイツ" },

	attacks: [
		{
			name: { ja: "はかいのうずしお" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数ぶん、相手のバトルポケモンについているエネルギーを選び、トラッシュする。" },
		},
		{
			name: { ja: "きずをえぐる" },
			damage: "80+",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手のバトルポケモンにダメカンがのっているなら、80ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563975,
				tcgplayer: 603562,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563975 },
		},
	],
	rarity: "Rare",
	dexId: [160],
}

export default card
