import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "エースバーン",
		'zh-tw': "閃焰王牌"
	},

	illustrator: "Ryuta Fuse",
	category: "Pokemon",
	hp: 170,
	types: ["Fire"],

	description: {
		ja: "攻守に 優れ 応援されると さらに 燃えるが スタンドプレイに 走り ピンチを 招くこともある。",
		'zh-tw': "擁有熟練的進攻和防守技巧。 只要得到聲援就會更有衝勁， 但有時會為了出風頭而弄巧成拙。"
	},

	stage: "Stage2",

	abilities: [{
		type: "Ability",

		name: {
			ja: "かじばのパワー",
			'zh-tw': "火場力量"
		},

		effect: {
			ja: "このポケモンが使うワザの、相手のバトルポケモンへのダメージは、相手がすでにとったサイド1枚につき「+30」される。",
			'zh-tw': "這隻寶可夢使用的招式，對對手的戰鬥寶可夢造成的傷害，依對手已經獲得的獎賞卡每1張「+30」點。"
		}
	}],

	attacks: [{
		name: {
			ja: "ひのたまシュート",
			'zh-tw': "火球射擊"
		},

		effect: {
			ja: "次の自分の番、このポケモンはワザが使えない。",
			'zh-tw': "在下個自己的回合，這隻寶可夢無法使用招式。"
		},

		damage: 150,
		cost: ["Fire", "Colorless"]
	}],

	weaknesses: [{
		type: "Water",
		value: "×2"
	}],

	retreat: 1,
	regulationMark: "E",
	evolveFrom: { ja: "ラビフット" },
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587782,
				tcgplayer: 595604,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [815]
}

export default card