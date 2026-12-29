import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ゴルーグ",
		'zh-tw': "泥偶巨人"
	},

	illustrator: "Teeziro",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],
	stage: "Stage1",

	attacks: [{
		name: {
			ja: "きょうかパンチ",
			'zh-tw': "強化拳"
		},

		effect: {
			ja: "このポケモンに「ポケモンのどうぐ」がついているなら、90ダメージ追加。",
			'zh-tw': "若這隻寶可夢身上附有「寶可夢道具」，則增加90點傷害。"
		},

		damage: "60+",
		cost: ["Psychic", "Colorless", "Colorless"]
	}, {
		name: {
			ja: "メガトンフォール",
			'zh-tw': "百萬噸墜落"
		},

		effect: {
			ja: "このポケモンにも30ダメージ。",
			'zh-tw': "這隻寶可夢也受到30點傷害。"
		},

		damage: 190,
		cost: ["Psychic", "Psychic", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Darkness",
		value: "×2"
	}],

	resistances: [{
		type: "Fighting",
		value: "-30"
	}],

	retreat: 4,
	regulationMark: "E",
	description: { ja: "体内に エネルギーを 生み出す 永久機関が あると いうが 未だに 解明は されていない。" },
	evolveFrom: { ja: "ゴビット" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587897,
				tcgplayer: 595747,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [623]
}

export default card