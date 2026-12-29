import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダ" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "そらを とぶことを ねがいつづけた けっか からだの さいぼうが へんかして つばさが はえてきた。" },
	stage: "Stage2",
	evolveFrom: { ja: "コモルー" },
	level: 62,

	attacks: [
		{
			name: { ja: "ちょくげき" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の弱点・抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
		{
			name: { ja: "ドラゴンフィニッシュ" },
			cost: ["Fire", "Fire", "Water", "Water"],
			effect: {
				ja: "自分の炎の基本エネルギーを2枚、または、水の基本エネルギーを2枚トラッシュ。炎をトラッシュしたなら、相手に100ダメージ。水をトラッシュしたなら、相手のベンチポケモン1匹に、100ダメージ。（トラッシュできないなら、このワザは失敗。）",
			},
		},
	],

	weaknesses: [{ type: "Colorless", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698887,
				tcgplayer: 605965,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698887,
				tcgplayer: 605965,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [373],
}

export default card
