import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "Satoshi Ohta",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "１０００ねんかんで ７にちだけ めを さまし どんな ねがいごとでも かなえる ちからを つかうという。" },
	stage: "Basic",
	level: 42,

	attacks: [
		{
			name: { ja: "ひとつのねがい" },
			cost: [],
			effect: { ja: "自分の山札の好きなカードを1枚選び、残りの山札を切る。その後、選んだカードを、山札の上にもどす。" },
		},
		{
			name: { ja: "はめつのねがい" },
			cost: ["Metal", "Metal"],
			effect: { ja: "自分のエネルギーをすべてトラッシュ。次の相手の番の終わりに、このワザを受けた相手はきぜつする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698428,
				tcgplayer: 606976,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 698428 },
		},
	],
	rarity: "Rare",
	dexId: [385],
}

export default card
