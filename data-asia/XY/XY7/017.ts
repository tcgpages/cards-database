import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ウルガモス" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "火山灰で 地上が 真っ暗に なったとき ウルガモスの 炎が 太陽の かわりに なったという。" },
	stage: "Stage1",
	evolveFrom: { ja: "メラルバ" },

	attacks: [
		{
			name: { ja: "サンバース" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを1枚選び、ベンチに出す。その後、山札から基本エネルギーを2枚まで選び、出したポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 60,
			cost: ["Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563529,
				tcgplayer: 603992,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563529,
				tcgplayer: 603992,
			},
		},
	],
	rarity: "Rare",
	dexId: [637],
}

export default card
