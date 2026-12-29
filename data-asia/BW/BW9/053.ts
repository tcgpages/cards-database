import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "リバースエッジ" },
			damage: 50,
			cost: ["Psychic", "Metal", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュから好きなカードを1枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "タイムプログレス" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている「プラズマエネルギー」の数ぶん、相手の山札を上からトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567565,
				tcgplayer: 602715,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 567565,
				tcgplayer: 602715,
			},
		},
	],
	rarity: "Rare",
	dexId: [483],
}

export default card
