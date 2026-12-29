import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "レックウザV" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 210,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "りゅうのはどう" },
			damage: 40,
			cost: ["Lightning"],
			effect: { ja: "自分の山札を上から2枚トラッシュする。" },
		},
		{
			name: { ja: "スパイラルバースト" },
			damage: "20+",
			cost: ["Fire", "Lightning"],
			effect: { ja: "のぞむなら、このポケモンについている炎または雷タイプのどちらかの基本エネルギーを2枚までトラッシュし、その枚数×80ダメージ追加。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681842,
				tcgplayer: 594004,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [384],
}

export default card
