import { Card } from "../../../interfaces"
import Set from "../SP1"

const card: Card = {
	set: Set,
	name: { ja: "ザマゼンタ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "いかなる 攻撃も 弾き返す 姿は 格闘王の盾 と 呼ばれ 恐れ 崇められた。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ごうけんのたて" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヘッドバング" },
			damage: 130,
			cost: ["Metal", "Metal", "Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 524775,
				tcgplayer: 595448,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [889],
}

export default card
