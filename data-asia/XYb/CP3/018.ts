import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "イベルタル" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: { ja: "漆黒の翼に秘められた 紅の情熱。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "デスウイング" },
			damage: 30,
			cost: ["Darkness"],
			effect: { ja: "自分のトラッシュから悪エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "やみのやいば" },
			damage: 100,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、次の自分の番、このポケモンはワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563133,
				tcgplayer: 605483,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [717],
}

export default card
