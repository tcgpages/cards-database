import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "イワーク" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "おおきく じょうぶな からだを くねらせ よじらせ じそく80キロで じめんを いきおいよく ほりすすむ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "エナジーヒーラー" },
			effect: { ja: "手札のエネルギーをこのポケモンに1枚つけるたび、このポケモンのHPを「10」回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "そこぢから" },
			damage: 80,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669030,
				tcgplayer: 608824,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669030 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669030,
				tcgplayer: 608905,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669030 },
		},
	],
	rarity: "Common",
	dexId: [95],
}

export default card
