import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "電気で 筋肉を 刺激するので 素早く 動ける。 筋肉痛も 電気で ほぐすので すぐ 治る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },

	attacks: [
		{
			name: { ja: "ひるがえす" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "フラッシュインパクト" },
			damage: 150,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分のベンチポケモン1匹にも、30ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568736 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [310],
}

export default card
