import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "イエッサン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "喜びや 感謝など ハッピーな 気持ちを 求め 人や ポケモンを かいがいしく 世話して まわる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "そだてじょうず" },
			cost: ["Colorless"],
			effect: { ja: "自分の場のポケモン1匹から進化するカードを、自分の山札から1枚選び、そのポケモンにのせて進化させる。そして山札を切る。" },
		},
		{
			name: { ja: "さいみんはどう" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801363,
				tcgplayer: 630274,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [876],
}

export default card
