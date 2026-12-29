import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ヨルノズク" },
	illustrator: "matazo",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "非常に 柔らかい 羽は 飛ぶとき 音を 出さないので こっそり 獲物に 近づける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホーホー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ほうせきさがし" },
			effect: {
				ja: "自分の番に、このカードを手札から出して進化させたとき、自分の場に「テラスタル」のポケモンがいるなら、1回使える。自分の山札からトレーナーズを2枚まで選び、相手に見せて、手札に加える。そして山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "スピードウイング" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 807550 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [164],
}

export default card
