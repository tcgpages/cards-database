import { Card } from "../../../interfaces";
import Set from "../SV2a";

const card: Card = {
	set: Set,
	name: {
		ja: "基本超エネルギー",
	},

	illustrator: "",
	category: "Energy",
	energyType: "Normal",

	effect: {
		ja: "&copy;Pokémon/Nintendo/Creatures/GAME FREAK ポケットモンスター・ポケモン・Pokémonは任天堂・クリーチャーズ・ゲームフリークの商標です。 このホームページに掲載された画像その他の内容の無断転載はお断りします。",
	},

	variants: [
		{
			languages: ["ja"],
			type: "holo",
			thirdParty: {
				tcgplayer: 566552,
				cardmarket: 719663,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "holo",
			thirdParty: {
				cardmarket: 719663,
			},
		},
	],

	regulationMark: "G",
	rarity: "Mega Hyper Rare",
};

export default card;
