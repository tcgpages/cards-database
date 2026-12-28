import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ファイヤーV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 220,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "じゃえんのつばさ" },
			effect: {
				ja: "自分の番に1回使える。自分のトラッシュから悪エネルギーを1枚選び、このポケモンにつける。この番、すでに別の「じゃえんのつばさ」を使っていたなら、この特性は使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "オーラバーン" },
			damage: 190,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 588132,
				tcgplayer: 596042,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [146],
}

export default card
