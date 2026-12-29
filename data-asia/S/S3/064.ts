import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ムゲンダイナV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "パワーアクセル" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、自分の手札から悪エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "ダイマックスほう" },
			damage: "120+",
			cost: ["Darkness", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンVMAX」なら、120ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568770 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [890],
}

export default card
