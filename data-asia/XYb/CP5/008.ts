import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "ボルケニオン" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "背中の アームから 体内の 水蒸気を 噴射する。 山 ひとつ 吹き飛ばす 威力。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しゅうちゅうほうか" },
			damage: "50×",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーの数ぶんコインを投げ、オモテの数×50ダメージ。" },
		},
		{
			name: { ja: "かえんインパクト" },
			damage: 100,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560382,
				tcgplayer: 606052,
			},
		},
	],
	rarity: "None",
	dexId: [721],
}

export default card
