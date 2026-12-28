import { Card } from "../../../interfaces"
import Set from "../SMA"

const card: Card = {
	set: Set,
	name: { ja: "オシャマリ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "ダンスが 得意で 踊りながら 次々に 水の バルーンを 作りだし 敵に ぶつけるぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "アシマリ" },

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "チャームボイス" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565165,
				tcgplayer: 597570,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [729],
}

export default card
