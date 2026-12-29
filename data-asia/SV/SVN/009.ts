import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "イキリンコex" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 160,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "イキリテイク" },
			effect: { ja: "最初の自分の番にだけ1回使える。自分の手札をすべてトラッシュし、山札を6枚引く。この番、すでに別の「イキリテイク」を使っていたなら、この特性は使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "きあいをいれる" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを2枚まで選び、ベンチポケモン1匹につける。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 807551 },
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [931],
}

export default card
