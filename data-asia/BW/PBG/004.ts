import { Card } from "../../../interfaces"
import Set from "../PBG"

const card: Card = {
	set: Set,
	name: { ja: "デスカーン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "本物の かんおけと 間違え 近寄ってきた 墓ドロボウを 体の 中に 閉じこめてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "デスマス" },

	attacks: [
		{
			name: { ja: "のびるうで" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "クレイジースラップ" },
			damage: "40×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 604987,
				cardmarket: 567978,
			},
		},
	],
	rarity: "None",
	dexId: [563],
}

export default card
