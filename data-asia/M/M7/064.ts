import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "フライゴン" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 150,
	types: ["Dragon"],

	description: { ja: "羽音は まるで 歌声。 音に 魅せられた者は 砂嵐に 巻き込まれ フライゴンの 餌食。" },
	stage: "Stage2",
	evolveFrom: { ja: "ビブラーバ" },

	attacks: [
		{
			name: { ja: "デザートウインド" },
			damage: 90,
			cost: ["Grass", "Fighting"],
			effect: { ja: "のぞむなら、相手のバトルポケモンについているエネルギーを2個選び、相手の山札にもどして切る。" },
		},
		{
			name: { ja: "スピードひこう" },
			damage: 150,
			cost: ["Grass", "Fighting", "Colorless"],
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735229 },
		},
	],
	regulationMark: "J",
	rarity: "Uncommon",
	dexId: [330],
}

export default card
