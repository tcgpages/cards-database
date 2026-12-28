import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ジジーロン" },
	illustrator: "Dsuke",
	category: "Pokemon",
	hp: 130,
	types: ["Dragon"],

	description: { ja: "心優しい 性質。 だが 一度 怒りに かられると 激しい 息吹で あたりを 破壊 し尽くす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちからのいぶき" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "自分の山札から基本エネルギーを1枚選び、自分の竜ポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "そこぢから" },
			damage: 150,
			cost: ["Water", "Fighting", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735233 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [780],
}

export default card
