import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,

	name: {
		ja: "カイリューV",
		'zh-tw': "快龍V"
	},

	illustrator: "Saki Hayashiro",
	category: "Pokemon",
	hp: 230,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: {
				ja: "ひきさく",
				'zh-tw': "撕裂",
			},
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: {
				ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果を計算しない。",
				'zh-tw': "這個招式的傷害不計算對手的戰鬥寶可夢身上的附加效果。",
			},
		},
		{
			name: {
				ja: "ドラゴンゲイル",
				'zh-tw': "龍之強風",
			},
			damage: 250,
			cost: ["Water", "Water", "Lightning"],
			effect: {
				ja: "自分のベンチポケモン全員にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力を計算しない。］",
				'zh-tw': "自己的所有備戰寶可夢也各受到20點傷害。[在備戰區不計算弱點・抵抗力。]",
			},
		},
	],

	retreat: 3,
	regulationMark: "E",
	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569454 },
			languages: ["ja"],
		},
	],
	rarity: "Holo Rare V",
	dexId: [149]
}

export default card