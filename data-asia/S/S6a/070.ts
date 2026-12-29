import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "リーフィアV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 200,
	types: ["Grass"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "りょくかさいぼう" },
			effect: { ja: "自分の番に1回使えて、使ったなら、自分の番は終わる。自分の山札から草エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "リーフブレード" },
			damage: "90+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570532 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
	dexId: [470],
}

export default card
