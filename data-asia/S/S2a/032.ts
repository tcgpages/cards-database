import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ルナトーン" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "月の 満ち欠けと パワーの 増減が 関係 しているらしく 満月の 夜 活発になる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みらいよち" },
			cost: ["Colorless"],
			effect: { ja: "自分または相手の山札を上から4枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "20+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570305 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [337],
}

export default card
