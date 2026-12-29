import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "トルネロスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ふきぬける" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "場に「スタジアム」が出ているなら、30ダメージを追加。" },
		},
		{
			name: { ja: "パワーブラスト" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569306,
				tcgplayer: 601423,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [641],
}

export default card
