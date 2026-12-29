import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "スターミー",
		'zh-tw': "寶石海星"
	},

	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: {
		ja: "強烈な サイコパワーを 放つとき コアと 呼ばれる 器官が 七色に きらめく。",
		'zh-tw': "釋放強烈的精神力量時，被稱為核心的器官就會 閃爍七彩光芒。"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "サイコキネシス",
			'zh-tw': "精神強念"
		},

		effect: {
			ja: "相手のバトルポケモンについているエネルギーの数×30ダメージ追加。",
			'zh-tw': "增加對手的戰鬥寶可夢身上附加的能量的數量×30點傷害。"
		},

		damage: "10+",
		cost: ["Psychic"]
	}, {
		name: {
			ja: "パワージェム",
			'zh-tw': "力量寶石"
		},

		damage: 60,
		cost: ["Psychic"]
	}],

	weaknesses: [{ type: "Darkness", value: "×2" }],

	retreat: 0,
	regulationMark: "F",
	evolveFrom: { ja: "ヒトデマン" },
	resistances: [{ type: "Fighting", value: "-30" }],
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587877,
				tcgplayer: 595724,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595725 },
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [121]
}

export default card