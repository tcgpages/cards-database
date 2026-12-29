import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],

	description: { ja: "４本の 腕で 相手を 捕らえ 複雑な 形に 締め上げる。 カイリキースペシャルと 人は呼ぶ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },

	attacks: [
		{
			name: { ja: "こうつうせいり" },
			cost: ["Fighting"],
			effect: { ja: "自分の山札を上から5枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
		},
		{
			name: { ja: "クロスチョップ" },
			damage: "80+",
			cost: ["Fighting", "Fighting"],
			effect: { ja: "コインを1回投げオモテなら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596457 },
		},
	],
	regulationMark: "C",
	rarity: "Common",
	dexId: [68],
}

export default card
