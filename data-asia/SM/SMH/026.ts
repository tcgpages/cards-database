import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "オーダイル" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 160,
	types: ["Water"],

	description: { ja: "普段は ゆっくりとした 動きだが 獲物に かみつくときは 目にも 止まらない スピードだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "アリゲイツ" },

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを、1個トラッシュする。" },
		},
		{
			name: { ja: "ハイドロスプラッシュ" },
			damage: 130,
			cost: ["Water", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564904,
				tcgplayer: 599241,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [160],
}

export default card
