import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ザシアン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "かつての 得物で 武装した。 キョダイマックスポケモンも 一刀の もとに 切り捨てる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きんぞくぶそう" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "アメイジングソード" },
			damage: "150+",
			cost: ["Grass", "Psychic", "Metal"],
			effect: { ja: "相手の場に「ポケモンVMAX」がいるなら、150ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571990 },
		},
	],
	regulationMark: "D",
	rarity: "Amazing Rare",
	dexId: [888],
}

export default card
