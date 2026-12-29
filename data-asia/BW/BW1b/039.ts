import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ナットレイ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "洞穴の 天井に はりつき 下を 通る 獲物に 向かって 鉄の トゲを 打ち込み 襲う。" },
	stage: "Stage1",
	evolveFrom: { ja: "テッシード" },

	attacks: [
		{
			name: { ja: "はがねのしょくしゅ" },
			damage: "30×",
			cost: ["Metal"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "ジャイロボール" },
			damage: 60,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。その後、相手は相手自身のバトルポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569973,
				tcgplayer: 600854,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569973,
				tcgplayer: 600854,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [598],
}

export default card
