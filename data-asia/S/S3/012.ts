import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモ" },
	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 170,
	types: ["Fire"],

	description: { ja: "強敵に 出会うと 手首から 炎を 噴き出す。 ジャンプで ビルを 跳び越す 脚力。" },
	stage: "Stage2",
	evolveFrom: { ja: "ワカシャモ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ダブルタイプ" },
			effect: { ja: "このポケモンは、場にいるかぎり炎と闘の2つのタイプになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ターボドライブ" },
			damage: 130,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568717 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [257],
}

export default card
