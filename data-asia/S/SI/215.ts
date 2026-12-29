import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラガラ",
		'zh-tw': "嘎啦嘎啦"
	},

	illustrator: "Narumi Sato",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],
	stage: "Stage1",

	attacks: [
		{
			name: {
				ja: "ホネブーメラン",
				'zh-tw': "骨頭回力鏢",
			},
			damage: "90×",
			cost: ["Fighting", "Colorless"],
			effect: {
				ja: "コインを2回投げ、オモテの数×90ダメージ。",
				'zh-tw': "擲2次硬幣，造成正面出現的次數×90點傷害。",
			},
		},
	],

	weaknesses: [{
		type: "Grass",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	description: { ja: "リズミカルに ホネを 打ち鳴らし 仲間と 連絡を 取りあっている。 そのパターンは ５０近く あるのだ。" },
	evolveFrom: { ja: "カラカラ" },
	abilities: [
		{
			type: "Ability",
			name: {
				ja: "カブトアーマー",
				'zh-tw': "戰鬥盔甲",
			},
			effect: {
				ja: "このポケモンが受けるワザのダメージは「-30」される。",
				'zh-tw': "這隻寶可夢受到招式的傷害「-30」點。",
			},
		},
	],
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 587925,
				tcgplayer: 595780,
			},
			languages: ["ja"],
		},
	],
	rarity: "None",
	dexId: [105]
}

export default card